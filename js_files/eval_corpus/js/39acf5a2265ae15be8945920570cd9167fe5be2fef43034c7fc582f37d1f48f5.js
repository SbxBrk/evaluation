
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[145804.14525002684,331406.85354315885,1.0,-1000000000000.0,6.741426826002879,2.5677684064478292e+306,-1000.0,NaN,5.0];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    function f6(a7, a8) {
FuzzerInjectionPoint(4);
        function f9() {
FuzzerInjectionPoint(5);
            %OptimizeMaglevOnNextCall(f9);
FuzzerInjectionPoint(6);
            for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(7);
            }
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v14 = ({ get: f9 }).get;
FuzzerInjectionPoint(10);
        v14(f9, v14);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    Object.defineProperty(this, Symbol.toPrimitive, { writable: true, configurable: true, value: f6 });
FuzzerInjectionPoint(13);
    this.set = f6;
FuzzerInjectionPoint(14);
    const v18 = this.console;
FuzzerInjectionPoint(15);
    let v19;
FuzzerInjectionPoint(16);
    try { v19 = v18.context(this); } catch (e) {}
FuzzerInjectionPoint(17);
    v19.profile();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
f3();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(22);
f3();
FuzzerInjectionPoint(23);