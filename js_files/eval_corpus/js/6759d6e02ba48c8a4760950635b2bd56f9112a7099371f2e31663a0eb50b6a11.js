
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(32);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    const v6 = v5 >>> v5;
FuzzerInjectionPoint(7);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(8);
        v2[v6] = v7;
FuzzerInjectionPoint(9);
        class C8 {

            static {
FuzzerInjectionPoint(11);
                this.propertyIsEnumerable(C8);
FuzzerInjectionPoint(12);
            }

        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v6;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(20);
f3();