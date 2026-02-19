
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (const v1 in 10) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function F2() {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v4 = [1935898983];
FuzzerInjectionPoint(7);
function f5(a6, a7) {
FuzzerInjectionPoint(8);
    try { a6(); } catch (e) {}
FuzzerInjectionPoint(9);
    F2[v4] = a7;
FuzzerInjectionPoint(10);
    function f9() {
FuzzerInjectionPoint(11);
        function f10(a11) {
FuzzerInjectionPoint(12);
            function f12(a13, a14) {
FuzzerInjectionPoint(13);
                with (Date) {
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
                return f12;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            return 10;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return f10;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    return v4;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
v4[Symbol.toPrimitive] = f5;
FuzzerInjectionPoint(24);
const v18 = [v4];
FuzzerInjectionPoint(25);
try { v18.toString(); } catch (e) {}
FuzzerInjectionPoint(26);