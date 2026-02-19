
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v2 = /(((\xed\xa0\x80))\x02\xed\xb0\x80)/mudsiy;
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        v2.multiline;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(8);
        const v6 = v1[v5];
FuzzerInjectionPoint(9);
        const v7 = v6 ^ v6;
FuzzerInjectionPoint(10);
        function f9() {
FuzzerInjectionPoint(11);
            for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(12);
                const v12 = 0 | (v10 >>> v10);
FuzzerInjectionPoint(13);
                v12 - v12;
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            return f0;
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        f9(v7);
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return v1;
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
FuzzerInjectionPoint(25);