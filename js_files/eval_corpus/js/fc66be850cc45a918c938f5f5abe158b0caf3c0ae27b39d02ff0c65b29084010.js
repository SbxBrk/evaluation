
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-65537,257,257,-39663,-2147483647,1347955005,1513077185];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        function f4() {
FuzzerInjectionPoint(5);
            try { ("fY").italics(); } catch (e) {}
FuzzerInjectionPoint(6);
            const v7 = [1000000.0,128.27171097499968,1000000.0,-0.0,37.7133214126809,3.524437328103886,NaN];
FuzzerInjectionPoint(7);
            function f8(a9, a10) {
FuzzerInjectionPoint(8);
                const v12 = new BigUint64Array();
FuzzerInjectionPoint(9);
                for (const v13 in v12) {
FuzzerInjectionPoint(10);
                }
FuzzerInjectionPoint(11);
                v7[a9];
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f8();
FuzzerInjectionPoint(14);
            f8(v7, v0, -2);
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        f4(f4(), v0);
FuzzerInjectionPoint(17);
        f4();
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f2;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const t20 = f2();
FuzzerInjectionPoint(22);
t20();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);