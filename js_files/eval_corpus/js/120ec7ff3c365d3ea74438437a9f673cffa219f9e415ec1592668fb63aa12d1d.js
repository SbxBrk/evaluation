
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [-865879.4747004735];
FuzzerInjectionPoint(3);
    const v5 = { ...v4 };
FuzzerInjectionPoint(4);
    return f0;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f0();
FuzzerInjectionPoint(7);
f0(v6, v6, v6);
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(9);
f0();
FuzzerInjectionPoint(10);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(11);
    return f9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v13 = f9();
FuzzerInjectionPoint(14);
f9(v6, v13, v13);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(16);
function f15() {
FuzzerInjectionPoint(17);
    const v18 = {

        816: -9223372036854775808,

        get d() {
FuzzerInjectionPoint(20);
            return this;
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    return -9223372036854775808;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f15();
FuzzerInjectionPoint(26);
f15();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f15);
FuzzerInjectionPoint(28);
f15();
FuzzerInjectionPoint(29);
f9();