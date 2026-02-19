
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = {

        ...a3,

        get f() {
FuzzerInjectionPoint(5);
            this.a = this;
FuzzerInjectionPoint(6);
            return a2;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v7 = f1();
FuzzerInjectionPoint(12);
function f8() {
FuzzerInjectionPoint(13);
    return f8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
function f9(a10) {
FuzzerInjectionPoint(16);
    return a10;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
Object.defineProperty(v7, "toJSON", { configurable: true, get: f8, set: f9 });
FuzzerInjectionPoint(19);
f1(-15n, v7);