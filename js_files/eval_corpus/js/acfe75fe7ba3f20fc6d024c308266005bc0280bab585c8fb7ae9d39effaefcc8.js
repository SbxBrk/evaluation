
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    let v4 = {};
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        const v6 = new Uint32Array(2942);
FuzzerInjectionPoint(5);
        v6[1489];
FuzzerInjectionPoint(6);
    } catch(e8) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v9 = --v4;
FuzzerInjectionPoint(9);
    Math.atan(v4 << v9);
FuzzerInjectionPoint(10);
    const v12 = v9 >>> 4040;
FuzzerInjectionPoint(11);
    v12 === v12;
FuzzerInjectionPoint(12);
    let v14 = 1000;
FuzzerInjectionPoint(13);
    -1000000000.0 >>> v14;
FuzzerInjectionPoint(14);
    return --v14;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);