
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    {
FuzzerInjectionPoint(5);
        const v4 = 0.6975918451492173 === C1;
FuzzerInjectionPoint(6);
        const v7 = Math.asinh();
FuzzerInjectionPoint(7);
        let v8 = v7 >>> v7;
FuzzerInjectionPoint(8);
        v8--;
FuzzerInjectionPoint(9);
        const v10 = C1 || v4;
FuzzerInjectionPoint(10);
        !v10;
FuzzerInjectionPoint(11);
        const v12 = v10 && 512;
FuzzerInjectionPoint(12);
        const v13 = v12 || v12;
FuzzerInjectionPoint(13);
        v13 && v13;
FuzzerInjectionPoint(14);
        let v15 = -2.0;
FuzzerInjectionPoint(15);
        function f16() {
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        const v17 = f16.length;
FuzzerInjectionPoint(18);
        v17 >> v17;
FuzzerInjectionPoint(19);
        const v19 = ++v15;
FuzzerInjectionPoint(20);
        const v20 = v19 >> 10;
FuzzerInjectionPoint(21);
        let v21 = 16;
FuzzerInjectionPoint(22);
        v21++;
FuzzerInjectionPoint(23);
        let v23 = 65536;
FuzzerInjectionPoint(24);
        v23++;
FuzzerInjectionPoint(25);
        const v25 = f16();
FuzzerInjectionPoint(26);
        try { v25(); } catch (e) {}
FuzzerInjectionPoint(27);
        const v27 = v19 ^ v20;
FuzzerInjectionPoint(28);
        v27 === v27;
FuzzerInjectionPoint(29);
        eval();
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f3();
FuzzerInjectionPoint(33);
f3();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(35);
f3();