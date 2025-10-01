const config = {
    "botToken": "", // Your bots token
    "botPort": 21, // Ex: 50001
    "botLicenseKey": "", // License key provided in bot portal (https://bots.relyhost.io/login)

    "ticketCap": 5, // Set to the number of max tickets you want a user to be able to open
    "deleteInviteLinks": false, // Still a WIP. This will not work as of now
    "blacklistedWords": [""], // Still a WIP. This will not work as of now
    "superUsers": [""], // Ex: ["",""] (Must be user IDs)

    "botCross": "", // X/Cross Emoji
    "botTick": "", // Check Emoji
    "botLoad": "" // Loading Emoji
}

module.exports = config