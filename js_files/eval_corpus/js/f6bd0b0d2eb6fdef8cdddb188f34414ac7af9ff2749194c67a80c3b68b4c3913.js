
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v2 = v1.at(v1);
FuzzerInjectionPoint(4);
    const v3 = v2 >> v2;
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    function f5() {
FuzzerInjectionPoint(10);
        const v7 = new ArrayBuffer(v2);
FuzzerInjectionPoint(11);
        const v9 = new DataView(v7);
FuzzerInjectionPoint(12);
        function f10(a11, a12, a13) {
FuzzerInjectionPoint(13);
            try { a11.add(); } catch (e) {}
FuzzerInjectionPoint(14);
            const v16 = ({ value: v9 }).value;
FuzzerInjectionPoint(15);
            let v17;
FuzzerInjectionPoint(16);
            try { v17 = v16.getFloat64(); } catch (e) {}
FuzzerInjectionPoint(17);
            return v17;
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        f10(f10, f10(v9));
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f5();
FuzzerInjectionPoint(22);
    function f21(a22) {
FuzzerInjectionPoint(23);
        return v3;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f21();
FuzzerInjectionPoint(26);
    function f24() {
FuzzerInjectionPoint(27);
        return f24;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    Float64Array.toString = f24;
FuzzerInjectionPoint(30);
    return f0;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
f0();
FuzzerInjectionPoint(33);
f0();
FuzzerInjectionPoint(34);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(35);
f0();
FuzzerInjectionPoint(36);