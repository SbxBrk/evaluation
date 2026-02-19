
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[];
FuzzerInjectionPoint(2);
0.8718886785637618 >> 0.8718886785637618;
FuzzerInjectionPoint(3);
let v3 = 0.10621942121589822;
FuzzerInjectionPoint(4);
Uint16Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    const v7 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(8);
        const v9 = v8 / v8;
FuzzerInjectionPoint(9);
        if (v7 >= v3) {
FuzzerInjectionPoint(10);
            v3 = v9;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f6;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const t14 = f6();
FuzzerInjectionPoint(16);
t14();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);