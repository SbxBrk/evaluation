
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Uint16Array(); } catch (e) {}
FuzzerInjectionPoint(2);
function f4(a5, a6) {
FuzzerInjectionPoint(3);
    try { a5.lastIndexOf(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
BigUint64Array[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(7);
new BigUint64Array();
FuzzerInjectionPoint(8);
function f10() {
FuzzerInjectionPoint(9);
    const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(10);
    v11.at(BigUint64Array);
FuzzerInjectionPoint(11);
    for (let v13 = 0; v13 < 5; v13++) {
FuzzerInjectionPoint(12);
        const v14 = v11[v13];
FuzzerInjectionPoint(13);
        v14 - v14;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f10();
FuzzerInjectionPoint(17);
f10();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(19);
f10();
FuzzerInjectionPoint(20);