/**
 * موصل توضيحي فقط.
 * لا يستخدم cookies أو جلسات حسابات شخصية.
 * أضف هنا تكاملاً مصرحاً به عندما تتوفر واجهة تدعم حالة الاستخدام.
 */
async function sendMessage(groupId, text) {
  throw new Error(
    "موصل ماسنجر غير مفعّل: لا توجد في هذا المشروع وسيلة رسمية عامة لإرسال رسائل إلى مجموعات Messenger الشخصية."
  );
}
module.exports = { sendMessage };
