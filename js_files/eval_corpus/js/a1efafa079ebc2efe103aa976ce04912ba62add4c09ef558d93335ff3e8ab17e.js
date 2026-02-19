
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        [v1];
FuzzerInjectionPoint(5);
        function f4() {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        class C5 extends f4 {

            #d = f4;

        }
FuzzerInjectionPoint(10);
        const v6 = new C5();
FuzzerInjectionPoint(11);
        const v7 = { ...v6 };
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return v1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();