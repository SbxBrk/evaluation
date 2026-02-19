
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = new BigUint64Array();
FuzzerInjectionPoint(4);
    function f4() {
FuzzerInjectionPoint(5);
        v3.length;
FuzzerInjectionPoint(6);
        return f0;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(9);
        const v7 = v1[v6];
FuzzerInjectionPoint(10);
        const v8 = [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(11);
        class C9 {

            2981 = v8;

        }
FuzzerInjectionPoint(14);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(15);
            return v3;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        delete v1[v7];
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return BigUint64Array;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
f0();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(24);
f0();