/* My Shift Diary - server settings (optional)

   server  : paste the Web app address from Google Apps Script between the quotes, for example
             "https://script.google.com/macros/s/AKfycb.../exec"
             Leave it "" to run the app WITHOUT any server (everything else works, nobody is listed).

   require : true  = every user must sign up once (name, phone number, blood group + consent).
                     Everyone who uses the app is then added to your list automatically.
             false = signing up is optional (a user can register from "My profile" if they want).
             (Only matters when a server address is set.)

   After editing, upload the whole folder again (GitHub / Netlify). */
window.SD_CONFIG={server:"https://script.google.com/macros/s/AKfycbwVaD3bzx8fr62EezAqYK7tnvkCtRhlZFLbbnu9QN4uPn9tfIFDbI6nZUqS6CjW8ji0/exec",require:true};