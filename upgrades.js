const DEFAULT_ROOT_DIRECTORY = '/home/companion/python'

module.exports = [
	/*
	 * Place your upgrade scripts here
	 * Remember that once it has been added it cannot be removed!
	 */
	function (_context, props) {
		const config = props.config
		if (!config || (typeof config.root_directory === 'string' && config.root_directory.trim().length > 0)) {
			return {
				updatedConfig: null,
				updatedActions: [],
				updatedFeedbacks: [],
			}
		}

		return {
			updatedConfig: {
				...config,
				root_directory: DEFAULT_ROOT_DIRECTORY,
			},
			updatedActions: [],
			updatedFeedbacks: [],
		}
	},
]
