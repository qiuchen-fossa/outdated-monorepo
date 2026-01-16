const _ = require('lodash');
const { format, parseISO } = require('date-fns');
const { v4: uuidv4 } = require('uuid');
const validator = require('validator');

const utils = {
  deepClone: (obj) => _.cloneDeep(obj),
  formatDate: (date, formatStr = 'yyyy-MM-dd') => format(parseISO(date), formatStr),
  generateId: () => uuidv4(),
  isEmail: (email) => validator.isEmail(email),
  isEmpty: (value) => _.isEmpty(value),
};

module.exports = utils;
