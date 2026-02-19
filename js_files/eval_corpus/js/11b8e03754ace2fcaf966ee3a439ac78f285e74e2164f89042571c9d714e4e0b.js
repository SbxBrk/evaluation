
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        function f7() {
FuzzerInjectionPoint(5);
            const v9 = new Uint8Array();
FuzzerInjectionPoint(6);
            g = v9.length;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f7();
FuzzerInjectionPoint(9);
        %OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(10);
        f7();
FuzzerInjectionPoint(11);
        return a4;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f3();
FuzzerInjectionPoint(14);
    f3();
FuzzerInjectionPoint(15);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(16);
    f3();
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new F0();
FuzzerInjectionPoint(19);
class C19 {

}
FuzzerInjectionPoint(21);
new C19();
FuzzerInjectionPoint(22);
[0.3414395155839758,4.0,-1.5499563803483958e+307,-372.1773299268698,0.9286533336298091,-804.0865926715935,0.23542936109242774,-280.7753559071027,805.1341271798628,0.06888664429150881];