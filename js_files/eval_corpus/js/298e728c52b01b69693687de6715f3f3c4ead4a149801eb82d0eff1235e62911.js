
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        const v5 = f4.toLocaleString();
FuzzerInjectionPoint(4);
        const v6 = /Q0k/ug;
FuzzerInjectionPoint(5);
        function f7(a8, a9) {
FuzzerInjectionPoint(6);
            v6.__proto__ = Int8Array;
FuzzerInjectionPoint(7);
            return v5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v10 = /xyz{1,}^xxx$/vgy;
FuzzerInjectionPoint(10);
        v10[Symbol.toPrimitive] = f7;
FuzzerInjectionPoint(11);
        return v5.replace(v6, v10);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f4();
FuzzerInjectionPoint(14);
    try { ("callee").localeCompare(this); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
this[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(17);
const v19 = this.console;
FuzzerInjectionPoint(18);
v19.warn(v19, this);
FuzzerInjectionPoint(19);