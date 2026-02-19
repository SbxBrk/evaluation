
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    const v4 = ([4,-61572,9,1957989437,1073741824,128,-2]).lastIndexOf();
FuzzerInjectionPoint(5);
    v4 >>> v4;
FuzzerInjectionPoint(6);
    Int32Array.e = Int32Array;
FuzzerInjectionPoint(7);
    const v8 = new BigUint64Array();
FuzzerInjectionPoint(8);
    const v9 = !v8;
FuzzerInjectionPoint(9);
    const v10 = v9 && v9;
FuzzerInjectionPoint(10);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(11);
        v11 == v11;
FuzzerInjectionPoint(12);
        function f13(a14, a15, a16) {
FuzzerInjectionPoint(13);
            return a15;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        %OptimizeMaglevOnNextCall(f13);
FuzzerInjectionPoint(16);
        typeof C1;
FuzzerInjectionPoint(17);
        new BigInt64Array();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return v10;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(24);
f2();