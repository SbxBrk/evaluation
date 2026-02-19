
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 255;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
try { new Float64Array(1000); } catch (e) {}
FuzzerInjectionPoint(5);
new Uint8ClampedArray(512);
FuzzerInjectionPoint(6);
function f10() {
FuzzerInjectionPoint(7);
    const v11 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(9);
        const v13 = v12 & v12;
FuzzerInjectionPoint(10);
        [v13,v13];
FuzzerInjectionPoint(11);
        function f15() {
FuzzerInjectionPoint(12);
            return 1000;
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
        class C16 extends f15 {

        }
FuzzerInjectionPoint(16);
        try { C16.call(129); } catch (e) {}
FuzzerInjectionPoint(17);
        try { new C16(); } catch (e) {}
FuzzerInjectionPoint(18);
        C16 = C16;
FuzzerInjectionPoint(19);
        gc({ type: "minor" });
FuzzerInjectionPoint(20);
        const v26 = { ...C16 };
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return v11;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f10();
FuzzerInjectionPoint(25);
f10();
FuzzerInjectionPoint(26);
%OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(27);
f10();