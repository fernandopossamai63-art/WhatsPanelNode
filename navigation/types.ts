export type ConversationsStackParamList = {
  ConversationsList: undefined;
  Chat: {
    conversationId: string;
    name: string;
  };
};

export type ResponsesStackParamList = {
  ResponsesList: undefined;
  EditResponse: {
    mode: "add" | "edit";
    templateId?: string;
  };
};

export type LogsStackParamList = {
  LogsList: undefined;
};

export type SettingsStackParamList = {
  SettingsList: undefined;
};

export type MainTabParamList = {
  ConversationsTab: undefined;
  ResponsesTab: undefined;
  LogsTab: undefined;
  SettingsTab: undefined;
};
