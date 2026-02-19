
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    const v12 = {

        f: a5,

        toString(a7) {
FuzzerInjectionPoint(5);
            return Reflect.construct(a7, [a7,Reflect,2.220446049250313e-16,Reflect], a7);
FuzzerInjectionPoint(6);
        },

        get a() {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C13 {

    static #m(a15, a16, a17, a18) {
FuzzerInjectionPoint(13);
    }

}
FuzzerInjectionPoint(15);
const v19 = new C13();
FuzzerInjectionPoint(16);
const v20 = [1000000000000.0,1.707640977331252];
FuzzerInjectionPoint(17);
function f21(a22, a23) {
FuzzerInjectionPoint(18);
    const v25 = Array();
FuzzerInjectionPoint(19);
    const v26 = { __proto__: v25 };
FuzzerInjectionPoint(20);
    v26[Symbol.isConcatSpreadable] = f3;
FuzzerInjectionPoint(21);
    const v29 = v26.concat();
FuzzerInjectionPoint(22);
    v29[0] = v19;
FuzzerInjectionPoint(23);
    v29.push(v20);
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f21(f21(), v20);
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f21);
FuzzerInjectionPoint(27);
f21();