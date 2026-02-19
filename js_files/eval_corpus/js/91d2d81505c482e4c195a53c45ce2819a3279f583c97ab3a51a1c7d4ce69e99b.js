
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    Int32Array[Int32Array] >>>= 3975;
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        const v5 = v1[v4];
FuzzerInjectionPoint(6);
        function f6(a7, a8) {
FuzzerInjectionPoint(7);
            const v11 = {

                set g(a10) {
FuzzerInjectionPoint(9);
                },

            };
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        const v13 = f6();
FuzzerInjectionPoint(13);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(14);
            v13.a;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        v5 != v5;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(22);
f0();