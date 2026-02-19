
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.global = 199;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        return 199;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    Object.defineProperty(a3, "unicode", { configurable: true, enumerable: true, get: f4 });
FuzzerInjectionPoint(7);
    function f5() {
FuzzerInjectionPoint(8);
        function f6(a7) {
FuzzerInjectionPoint(9);
            function F8(a10, a11) {
FuzzerInjectionPoint(10);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
            }
FuzzerInjectionPoint(12);
            F8[0] = f6;
FuzzerInjectionPoint(13);
            return F8;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f6.toString = f5;
FuzzerInjectionPoint(16);
        Object.defineProperty(Uint8Array, "exec", { writable: true, value: f6 });
FuzzerInjectionPoint(17);
        /zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(18);
        return a3;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f5();
FuzzerInjectionPoint(21);
    return 199;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
try { f2(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(24);