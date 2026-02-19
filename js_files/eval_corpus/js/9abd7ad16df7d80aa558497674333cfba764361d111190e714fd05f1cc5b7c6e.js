
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
undefined ?? undefined;
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    const v6 = [536870912,4];
FuzzerInjectionPoint(5);
    v6[7] = 0.876497329080581;
FuzzerInjectionPoint(6);
    const v7 = v6[7];
FuzzerInjectionPoint(7);
    const v9 = {

        get a() {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v7 ** v7;
FuzzerInjectionPoint(12);
    return f5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
const v12 = f5();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(17);
v12();