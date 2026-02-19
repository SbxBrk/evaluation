
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [-1000000000.0,0.7606289198876784,1000000000.0,937.753854666799];
FuzzerInjectionPoint(3);
    const v3 = v2.fill;
FuzzerInjectionPoint(4);
    v3.apply(4, v3);
FuzzerInjectionPoint(5);
    v3.value = v3;
FuzzerInjectionPoint(6);
    const v5 = [f1,f1,f1,f1];
FuzzerInjectionPoint(7);
    const v8 = {

        valueOf(a7) {
FuzzerInjectionPoint(9);
            %VerifyType(v5);
FuzzerInjectionPoint(10);
            return v3;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();