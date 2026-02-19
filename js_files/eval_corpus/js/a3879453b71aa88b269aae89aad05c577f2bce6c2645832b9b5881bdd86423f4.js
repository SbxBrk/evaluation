
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 16;
FuzzerInjectionPoint(2);
let v2 = 0.36000097874868464;
FuzzerInjectionPoint(3);
const v3 = {};
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        function f6() {
FuzzerInjectionPoint(7);
            return v5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        ({"a":Uint16Array,"f":v0,"h":v2,} = v3);
FuzzerInjectionPoint(10);
        ([-6,-14,536870887,3,-9007199254740991,-33148,4294967295,2147483647,58936])[8];
FuzzerInjectionPoint(11);
        ([40028,10,-30308,268435456,10,9223372036854775807,1339650615])[5];
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);