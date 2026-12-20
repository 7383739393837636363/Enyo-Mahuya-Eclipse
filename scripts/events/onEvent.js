const allOnEvent = global.KnightBot.onEvent;

module.exports = {
	config: {
		name: "onEvent",
		version: "1.0.0",
		author: "Inno Alt_Mahuya Eclipse",
		description: "Loop to all events in global.KnightBot.onEvent and run when triggered",
		category: "events"
	},

	onStart: async ({ api, args, message, event, threadsData, usersData, dashBoardData, globalData, threadModel, userModel, dashBoardModel, globalModel, role, commandName }) => {
		for (const item of allOnEvent) {
			if (typeof item === "string") continue;
			
			try {
				if (typeof item.onStart === "function") {
					await item.onStart({ 
						api, 
						args, 
						message, 
						event, 
						threadsData, 
						usersData, 
						dashBoardData, 
						globalData, 
						threadModel, 
						userModel, 
						dashBoardModel, 
						globalModel, 
						role, 
						commandName 
					});
				}
			} catch (err) {
				console.error(`[ Enyo Saan V1 EVENT ERROR ] Event ${item.config?.name || "Unknown"} failed:`, err);
			}
		}
	}
};
          
