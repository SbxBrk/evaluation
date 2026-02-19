
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1.4515950557949409e+308;
FuzzerInjectionPoint(2);
let v1 = Infinity;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    return a3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = [f2];
FuzzerInjectionPoint(7);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    return a8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
let v9 = f5();
FuzzerInjectionPoint(11);
function f10(a11) {
FuzzerInjectionPoint(12);
    class C12 {

        static {
FuzzerInjectionPoint(14);
            [f5,v1,v0,...f2] = v4;
FuzzerInjectionPoint(15);
            v9 ** v9;
FuzzerInjectionPoint(16);
            ++v9;
FuzzerInjectionPoint(17);
        }

    }
FuzzerInjectionPoint(19);
    return C12;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f10(f10());
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(23);
f10(v9);