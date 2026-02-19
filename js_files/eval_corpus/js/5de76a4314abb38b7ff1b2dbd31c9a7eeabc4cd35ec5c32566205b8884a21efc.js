
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray(32);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    v5[1073741824] = 1073741824;
FuzzerInjectionPoint(5);
    const v6 = v5[1073741824];
FuzzerInjectionPoint(6);
    const v7 = v6 / v6;
FuzzerInjectionPoint(7);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(8);
        const v10 = [-1000000000.0,-612174.9596532575,1.400162745046439e+308,3.0,NaN,1000000000.0];
FuzzerInjectionPoint(9);
        function f11(a12, a13, a14) {
FuzzerInjectionPoint(10);
            const v16 = ({}).constructor;
FuzzerInjectionPoint(11);
            v10.includes(16, [-15,65536,-9223372036854775808]);
FuzzerInjectionPoint(12);
            v16.seal(a12);
FuzzerInjectionPoint(13);
            return v3;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f11(v10);
FuzzerInjectionPoint(16);
        v3[v7] = v7;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f4;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);