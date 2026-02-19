
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v2 = [53896,2,16,536870887,2146392764,4294967297,-4294967295];
FuzzerInjectionPoint(4);
    const v3 = [54984];
FuzzerInjectionPoint(5);
    v2.concat(...v3, ...v3);
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        constructor(constructor, constructor, constructor, constructor);
FuzzerInjectionPoint(8);
        function f8() {
FuzzerInjectionPoint(9);
            const v9 = { 257: f8 };
FuzzerInjectionPoint(10);
            return v5;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        function f10() {
FuzzerInjectionPoint(13);
            const v12 = 1n <= 1n;
FuzzerInjectionPoint(14);
            class C13 {

            }
FuzzerInjectionPoint(16);
            try { C13(v12); } catch (e) {}
FuzzerInjectionPoint(17);
            return v3;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f10();
FuzzerInjectionPoint(20);
        v1[v5];
FuzzerInjectionPoint(21);
        function f17(a18, a19, a20) {
FuzzerInjectionPoint(22);
            return a19;
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    return v2;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
f0();
FuzzerInjectionPoint(29);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(30);
f0();