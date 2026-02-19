
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int8Array(13215299);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v13 = {

        m(a5, a6) {
FuzzerInjectionPoint(5);
            gc({});
FuzzerInjectionPoint(6);
            class C12 extends Uint32Array {

            }
FuzzerInjectionPoint(8);
            C12.g = C12;
FuzzerInjectionPoint(9);
            return C12;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    const v14 = v13.m(Int8Array);
FuzzerInjectionPoint(13);
    function f15(a16) {
FuzzerInjectionPoint(14);
        class C17 {

            constructor(a19, a20, a21, a22) {
FuzzerInjectionPoint(16);
                arguments[979] = arguments;
FuzzerInjectionPoint(17);
            }

        }
FuzzerInjectionPoint(19);
        new C17(C17, f3, v14, f15);
FuzzerInjectionPoint(20);
        return C17;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f15();
FuzzerInjectionPoint(23);
    return v13;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f3();