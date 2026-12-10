import { createGetKcContextMock } from "@keycloakify/login-ui/KcContext/getKcContextMock";
import { kcEnvDefaults, themeNames } from "../../kc.gen";
import type { KcContextExtension, KcContextExtensionPerPage } from "../KcContext";

const kcContextExtension: KcContextExtension = {
    themeName: themeNames[0],
    client: {
        baseUrl: "https://my-theme.keycloakify.dev"
    },
    darkMode: true,
    properties: {
        ...kcEnvDefaults
    }
};
// Every field is optional; the pages are listed so the mock matches the type.
const kcContextExtensionPerPage: KcContextExtensionPerPage = {
    "register.ftl": {},
    "login.ftl": {},
    "login-reset-password.ftl": {}
};

export const { getKcContextMock } = createGetKcContextMock({
    kcContextExtension,
    kcContextExtensionPerPage,
    overrides: {},
    overridesPerPage: {
        // The upstream "#" loads the current page, the Vitest runner, in each hidden iframe.
        "frontchannel-logout.ftl": {
            logout: {
                clients: [
                    { name: "myApp", frontChannelLogoutUrl: "about:blank" },
                    { name: "myApp2", frontChannelLogoutUrl: "about:blank" }
                ]
            }
        },
        // The upstream "<Message header>" reads as a tag, which kcSanitize may strip to an empty heading.
        "info.ftl": {
            messageHeader: "Message header"
        }
    }
});
