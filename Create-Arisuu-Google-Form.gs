/**
 * Creates Arisuu's Bloxburg commission request Google Form, response sheet,
 * and a Gmail notification trigger for each new submission.
 *
 * Run createArisuuRequestForm() ONCE from script.google.com while signed in
 * to the Google account where you want to receive and manage requests.
 */
const ARISUU_NOTIFICATION_EMAIL = 'namisasitoula@gmail.com';

function createArisuuRequestForm() {
  const properties = PropertiesService.getScriptProperties();
  if (properties.getProperty('ARISUU_FORM_ID')) {
    throw new Error(
      'An Arisuu form was already created by this script. Check the execution log for the saved links; do not run the setup twice.'
    );
  }

  const form = FormApp.create('Arisuu | Bloxburg Build Request');
  form.setPublished(true);
  form.setDescription(
    'Tell Arisuu about the Bloxburg home or space you would like built. ' +
    'Please do not include passwords, payment card details, or private account information.'
  );
  form.setConfirmationMessage(
    'Your build request has been sent to Arisuu. Thank you for sharing your idea! ♡'
  );
  form.setCollectEmail(false); // Contact email is asked as a regular required question below.
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(true);

  form.addTextItem()
    .setTitle('Roblox username')
    .setHelpText('Enter your Roblox display username or account username.')
    .setRequired(true);

  const emailValidation = FormApp.createTextValidation()
    .requireTextIsEmail()
    .setHelpText('Please enter a valid email address.')
    .build();
  form.addTextItem()
    .setTitle('Contact email')
    .setHelpText('An email address where Arisuu can contact you about the build.')
    .setValidation(emailValidation)
    .setRequired(true);

  form.addListItem()
    .setTitle('What would you like built?')
    .setChoiceValues([
      'Exterior only',
      'Interior only',
      'Full house (exterior + interior)',
      'One room / room makeover',
      'Landscaping',
      'Not sure yet'
    ])
    .setRequired(true);

  form.addListItem()
    .setTitle('Preferred build style')
    .setChoiceValues([
      'Cozy cottage / farmhouse',
      'Modern / contemporary',
      'Suburban family home',
      'Traditional / classic',
      'Mediterranean',
      'Scandinavian / minimal',
      'Luxury / mansion',
      'Pastel / pink / cute',
      'Dark / moody',
      'Other / custom mix'
    ])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Your build budget')
    .setHelpText('Enter your budget and its unit (for example, 100k Bloxburg cash, 500 Robux, or flexible).')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Preferred payment method')
    .setChoiceValues([
      'Bloxburg Cash',
      'Robux',
      'Real-life money'
    ])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('Anything else Arisuu should know?')
    .setHelpText('Optional: number of bedrooms, colours, inspiration links, plot size, must-have rooms, or other details.')
    .setRequired(false);

  const responseSheet = SpreadsheetApp.create('Arisuu | Bloxburg Build Requests');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, responseSheet.getId());

  // Save the IDs so the setup cannot accidentally create duplicate forms.
  properties.setProperty('ARISUU_FORM_ID', form.getId());
  properties.setProperty('ARISUU_RESPONSE_SHEET_ID', responseSheet.getId());

  // Send a notification email whenever someone submits the form.
  ScriptApp.newTrigger('emailArisuuNewBuildRequest')
    .forForm(form)
    .onFormSubmit()
    .create();

  Logger.log('FORM_RESPONDER_URL=' + form.getPublishedUrl());
  Logger.log('FORM_EDITOR_URL=' + form.getEditUrl());
  Logger.log('RESPONSES_SHEET_URL=' + responseSheet.getUrl());
  Logger.log('NOTIFICATION_EMAIL=' + ARISUU_NOTIFICATION_EMAIL);
}

/** Installable trigger: runs automatically after each Google Form submission. */
function emailArisuuNewBuildRequest(event) {
  if (!event || !event.response) return;

  const response = event.response;
  const answers = response.getItemResponses().map(itemResponse => {
    const title = itemResponse.getItem().getTitle();
    const answer = itemResponse.getResponse();
    const text = Array.isArray(answer) ? answer.join(', ') : String(answer || 'Not provided');
    return title + ':\n' + text;
  });

  const submittedAt = response.getTimestamp();
  const message = [
    'A new Bloxburg build request was submitted to Arisuu.',
    'Submitted: ' + submittedAt,
    '',
    answers.join('\n\n'),
    '',
    'Open Google Forms to review the response and update your commission list.'
  ].join('\n');

  MailApp.sendEmail({
    to: ARISUU_NOTIFICATION_EMAIL,
    subject: 'New Arisuu Bloxburg build request',
    body: message
  });
}
