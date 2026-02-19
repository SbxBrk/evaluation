
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9.996928513225981,-850.8298781171216,0.5525383962174587,NaN,2.220446049250313e-16,6.475825245332373e+307,2.812424801887903e+307];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v9 = {

        o(a6, a7) {
FuzzerInjectionPoint(5);
            return this.pop(a3, a6, v0, a7, this);
FuzzerInjectionPoint(6);
        },

        __proto__: v0,

    };
FuzzerInjectionPoint(9);
    v9.o(v0, v9);
FuzzerInjectionPoint(10);
    return a2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f1(v0, v0, v0);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(15);
f1(f1, f1, v11);