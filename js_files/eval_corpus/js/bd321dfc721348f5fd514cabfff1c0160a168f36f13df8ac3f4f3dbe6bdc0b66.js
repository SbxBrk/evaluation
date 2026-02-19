
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1() {
FuzzerInjectionPoint(5);
    const v2 = [];
FuzzerInjectionPoint(6);
    const v6 = {

        __proto__: v2,

        valueOf() {
FuzzerInjectionPoint(9);
            this.push(f0);
FuzzerInjectionPoint(10);
            this.includes();
FuzzerInjectionPoint(11);
            return f1;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v6.valueOf();
FuzzerInjectionPoint(15);
    return v2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();