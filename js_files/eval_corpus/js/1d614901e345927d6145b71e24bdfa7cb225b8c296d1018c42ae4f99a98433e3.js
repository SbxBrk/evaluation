
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        function f4(a5) {
FuzzerInjectionPoint(4);
            function F6(a8, a9) {
FuzzerInjectionPoint(5);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            F6[1] = f4;
FuzzerInjectionPoint(8);
            return F6;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f4.toString = f3;
FuzzerInjectionPoint(11);
        Object.defineProperty(Uint8Array, "exec", { writable: true, value: f4 });
FuzzerInjectionPoint(12);
        return /zg/ud[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f3();
FuzzerInjectionPoint(15);
    return a2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
try { f1(); } catch (e) {}
FuzzerInjectionPoint(18);