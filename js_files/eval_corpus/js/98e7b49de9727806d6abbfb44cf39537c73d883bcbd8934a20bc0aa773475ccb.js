
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let v2 = 0; v2 < 100; v2++) {
FuzzerInjectionPoint(2);
    const v14 = {

        valueOf() {
FuzzerInjectionPoint(4);
            function f4() {
FuzzerInjectionPoint(5);
                const v8 = Math.log2(45324);
FuzzerInjectionPoint(6);
                v8 >>> v8;
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            f4();
FuzzerInjectionPoint(9);
            %OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(10);
            function F11() {
FuzzerInjectionPoint(11);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            class C13 extends F11 {

            }
FuzzerInjectionPoint(15);
            return Int32Array;
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v14.valueOf();
FuzzerInjectionPoint(19);
}