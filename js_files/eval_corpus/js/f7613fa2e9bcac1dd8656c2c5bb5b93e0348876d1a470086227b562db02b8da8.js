
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,0.009623658467885599,5.641038504613066e+306,-2.220446049250313e-16,-681.7119321360699,-4.0];
FuzzerInjectionPoint(2);
const v1 = [-2147483649,1547732487,-38711];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    class C3 {

    }
FuzzerInjectionPoint(6);
    const v6 = C3[Symbol.hasInstance];
FuzzerInjectionPoint(7);
    v6.call(v0, v1);
FuzzerInjectionPoint(8);
    return v6;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(13);
f2();