
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try { Float32Array(); } catch (e) {}
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    let v6 = 8;
FuzzerInjectionPoint(4);
    v6--;
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        let v10;
FuzzerInjectionPoint(7);
        try { v10 = Uint8Array.at(); } catch (e) {}
FuzzerInjectionPoint(8);
        const v11 = new Uint8Array(v10, v6);
FuzzerInjectionPoint(9);
        const v12 = v11.length;
FuzzerInjectionPoint(10);
        v12 >>> v12;
FuzzerInjectionPoint(11);
        g = v6;
FuzzerInjectionPoint(12);
        -g;
FuzzerInjectionPoint(13);
        return v6;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f8();
FuzzerInjectionPoint(16);
    let v17 = f8();
FuzzerInjectionPoint(17);
    v17--;
FuzzerInjectionPoint(18);
    f8();
FuzzerInjectionPoint(19);
    let v20 = undefined;
FuzzerInjectionPoint(20);
    v20 = -4294967295;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f4();
FuzzerInjectionPoint(23);
f4();
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);