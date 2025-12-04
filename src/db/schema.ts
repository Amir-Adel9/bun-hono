import * as authSchema from './auth.schema';

export const schema = {
  user: authSchema.user,
  account: authSchema.account,
  verification: authSchema.verification,
  userRelations: authSchema.userRelations,
  accountRelations: authSchema.accountRelations,
};
