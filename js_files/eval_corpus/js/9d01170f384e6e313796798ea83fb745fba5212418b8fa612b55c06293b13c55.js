
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    let v6;
FuzzerInjectionPoint(3);
    try { v6 = a5.from(); } catch (e) {}
FuzzerInjectionPoint(4);
    const v8 = new Int16Array(a5, v6);
FuzzerInjectionPoint(5);
    let v9 = undefined;
FuzzerInjectionPoint(6);
    function f10() {
FuzzerInjectionPoint(7);
        const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
        let v12 = -4294967295;
FuzzerInjectionPoint(9);
        Date.UTC(v6);
FuzzerInjectionPoint(10);
        v8["includes"]();
FuzzerInjectionPoint(11);
        [v9,v12] = v11;
FuzzerInjectionPoint(12);
        return a5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f10();
FuzzerInjectionPoint(15);
    return a5;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2(3916, f2, BigUint64Array);
FuzzerInjectionPoint(18);
const v19 = f2();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2(BigUint64Array, v19, BigUint64Array);
FuzzerInjectionPoint(21);