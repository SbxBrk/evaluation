
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v5 = {

        ["1000"]: "1000",

        set e(a4) {
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
Object.defineProperty(f1, "e", { writable: true, configurable: true, enumerable: true, value: -465878.34986973205 });
FuzzerInjectionPoint(10);
const v6 = f1();
FuzzerInjectionPoint(11);
function F7(a9, a10) {
FuzzerInjectionPoint(12);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
    function f11(a12) {
FuzzerInjectionPoint(14);
        f1.arguments;
FuzzerInjectionPoint(15);
        return a12;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    Object.defineProperty(a9, "e", { enumerable: true, set: f11 });
FuzzerInjectionPoint(18);
    a9.e = a9;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F7(f1);
FuzzerInjectionPoint(21);
new F7(v6);