
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(2);
FuzzerInjectionPoint(2);
const v5 = { ...v2 };
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(6);
        v7[v8];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    function f11(a12) {
FuzzerInjectionPoint(9);
        a12 != a12;
FuzzerInjectionPoint(10);
        const v16 = {

            set b(a15) {
FuzzerInjectionPoint(12);
                super[a15] = this;
FuzzerInjectionPoint(13);
                Uint8ClampedArray.c = a12;
FuzzerInjectionPoint(14);
            },

        };
FuzzerInjectionPoint(16);
        return -4294967295;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f11(-4294967295);
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f6();
FuzzerInjectionPoint(21);
f6();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(23);
f6();