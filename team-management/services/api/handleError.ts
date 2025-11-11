import { isAxiosError } from "axios";

const handleAxiosError = (error: unknown) => {
	if (isAxiosError(error)) {
		if (error.response) {
			throw new Error(error.response.data.message || "Server Error");
		} else if (error.request) {
			throw new Error("No response from server");
		} else {
			throw new Error(error.message);
		}
	} else {
		throw new Error("Unknown error occurred");
	}
};

export default handleAxiosError;
