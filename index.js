/**
 * @typedef {Object} Transaction
 * @property {string} transaction_id - Уникальный идентификатор
 * @property {string} transaction_date - Дата (ГГГГ-ММ-ДД)
 * @property {number} transaction_amount - Сумма
 * @property {string} transaction_type - Тип (debit или credit)
 * @property {string} transaction_description - Описание
 * @property {string} merchant_name - Название магазина
 * @property {string} card_type - Тип карты
 */

/** @type {Transaction[]} */
const transactions = [
    {
        transaction_id: "1",
        transaction_date: "2025-01-10",
        transaction_amount: 150.00,
        transaction_type: "debit",
        transaction_description: "Grocery shopping",
        merchant_name: "SuperFood",
        card_type: "debit"
    },
    {
        transaction_id: "2",
        transaction_date: "2025-01-15",
        transaction_amount: 5000.00,
        transaction_type: "credit",
        transaction_description: "Monthly Salary",
        merchant_name: "TechCompany",
        card_type: "credit"
    },
    {
        transaction_id: "3",
        transaction_date: "2025-02-05",
        transaction_amount: 30.00,
        transaction_type: "debit",
        transaction_description: "Coffee",
        merchant_name: "Starbucks",
        card_type: "debit"
    }
];

/**
 * Возвращает массив уникальных типов транзакций.
 * @param {Transaction[]} transactions
 * @returns {string[]}
 */
const getUniqueTransactionTypes = (transactions) =>
    Array.from(new Set(transactions.map(t => t.transaction_type)));

/**
 * Вычисляет общую сумму всех транзакций.
 * @param {Transaction[]} transactions
 * @returns {number}
 */
const calculateTotalAmount = (transactions) =>
    transactions.reduce((sum, t) => sum + t.transaction_amount, 0);

/**
 * [extra] Вычисляет общую сумму транзакций за указанный год, месяц и день.
 * @param {Transaction[]} transactions
 * @param {number} [year]
 * @param {number} [month]
 * @param {number} [day]
 * @returns {number}
 */
function calculateTotalAmountByDate(transactions, year, month, day) {
    return transactions.filter(t => {
        const date = new Date(t.transaction_date);
        const yMatch = year ? date.getFullYear() === year : true;
        const mMatch = month ? (date.getMonth() + 1) === month : true;
        const dMatch = day ? date.getDate() === day : true;
        return yMatch && mMatch && dMatch;
    }).reduce((sum, t) => sum + t.transaction_amount, 0);
}

/**
 * Возвращает транзакции указанного типа.
 * @param {Transaction[]} transactions
 * @param {string} type
 * @returns {Transaction[]}
 */
const getTransactionByType = (transactions, type) =>
    transactions.filter(t => t.transaction_type === type);

/**
 * Возвращает транзакции в указанном диапазоне дат.
 * @param {Transaction[]} transactions
 * @param {string} startDate
 * @param {string} endDate
 * @returns {Transaction[]}
 */
function getTransactionsInDateRange(transactions, startDate, endDate) {
    const start = new Date(startDate);
    const end = new Date(endDate);
    return transactions.filter(t => {
        const current = new Date(t.transaction_date);
        return current >= start && current <= end;
    });
}

/**
 * Возвращает транзакции по названию магазина.
 * @param {Transaction[]} transactions
 * @param {string} merchantName
 * @returns {Transaction[]}
 */
const getTransactionsByMerchant = (transactions, merchantName) =>
    transactions.filter(t => t.merchant_name === merchantName);

/**
 * Возвращает среднее значение транзакций.
 * @param {Transaction[]} transactions
 * @returns {number}
 */
const calculateAverageTransactionAmount = (transactions) =>
    transactions.length === 0 ? 0 : calculateTotalAmount(transactions) / transactions.length;

/**
 * Возвращает транзакции в заданном диапазоне сумм.
 * @param {Transaction[]} transactions
 * @param {number} minAmount
 * @param {number} maxAmount
 * @returns {Transaction[]}
 */
const getTransactionsByAmountRange = (transactions, minAmount, maxAmount) =>
    transactions.filter(t => t.transaction_amount >= minAmount && t.transaction_amount <= maxAmount);

/**
 * Вычисляет общую сумму дебетовых транзакций.
 * @param {Transaction[]} transactions
 * @returns {number}
 */
const calculateTotalDebitAmount = (transactions) =>
    calculateTotalAmount(getTransactionByType(transactions, 'debit'));

/**
 * Возвращает месяц, в котором было больше всего транзакций.
 * @param {Transaction[]} transactions
 * @returns {string}
 */
function findMostTransactionsMonth(transactions) {
    if (transactions.length === 0) return "Данные отсутствуют";
    const counts = transactions.reduce((acc, t) => {
        const month = t.transaction_date.slice(0, 7); // Формат YYYY-MM
        acc[month] = (acc[month] || 0) + 1;
        return acc;
    }, {});
    return Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);
}

/**
 * Возвращает месяц, в котором было больше дебетовых транзакций.
 * @param {Transaction[]} transactions
 * @returns {string}
 */
const findMostDebitTransactionMonth = (transactions) =>
    findMostTransactionsMonth(getTransactionByType(transactions, 'debit'));

/**
 * Возвращает тип транзакций, которых больше всего.
 * @param {Transaction[]} transactions
 * @returns {string}
 */
function mostTransactionTypes(transactions) {
    const debits = getTransactionByType(transactions, 'debit').length;
    const credits = getTransactionByType(transactions, 'credit').length;
    if (debits > credits) return 'debit';
    if (credits > debits) return 'credit';
    return 'equal';
}

/**
 * Возвращает транзакции до указанной даты.
 * @param {Transaction[]} transactions
 * @param {string} date
 * @returns {Transaction[]}
 */
const getTransactionsBeforeDate = (transactions, date) => {
    const target = new Date(date);
    return transactions.filter(t => new Date(t.transaction_date) < target);
};

/**
 * Возвращает транзакцию по ее ID.
 * @param {Transaction[]} transactions
 * @param {string} id
 * @returns {Transaction|undefined}
 */
const findTransactionById = (transactions, id) =>
    transactions.find(t => t.transaction_id === id);

/**
 * Возвращает новый массив, содержащий только описания транзакций.
 * @param {Transaction[]} transactions
 * @returns {string[]}
 */
const mapTransactionDescriptions = (transactions) =>
    transactions.map(t => t.transaction_description);


console.log("Уникальные типы:", getUniqueTransactionTypes(transactions));
console.log("Общая сумма:", calculateTotalAmount(transactions));
console.log("Средний чек:", calculateAverageTransactionAmount(transactions).toFixed(2));
console.log("Самый активный месяц:", findMostTransactionsMonth(transactions));
console.log("Тип-лидер:", mostTransactionTypes(transactions));
console.log("Транзакции до 2025-01-12:", getTransactionsBeforeDate(transactions, "2025-01-12"));
console.log("Поиск по ID '2':", findTransactionById(transactions, "2"));

// [extra]
console.log("Пустой массив (сумма):", calculateTotalAmount([]));
console.log("Одна транзакция (среднее):", calculateAverageTransactionAmount([transactions[0]]));