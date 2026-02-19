
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.global = 199;
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
        function f5(a6) {
FuzzerInjectionPoint(5);
            function F7(a9, a10) {
FuzzerInjectionPoint(6);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
            F7[0] = f5;
FuzzerInjectionPoint(9);
            return F7;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        f5.toString = f4;
FuzzerInjectionPoint(12);
        Object.defineProperty(Uint8Array, "exec", { writable: true, value: f5 });
FuzzerInjectionPoint(13);
        /zg/mdv[Symbol.replace].call(Uint8Array);
FuzzerInjectionPoint(14);
        return a3;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f4();
FuzzerInjectionPoint(17);
    return f4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
try { f2(Uint8Array); } catch (e) {}
FuzzerInjectionPoint(20);