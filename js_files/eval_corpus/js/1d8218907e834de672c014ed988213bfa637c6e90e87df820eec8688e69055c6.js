
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
} catch(e0) {
FuzzerInjectionPoint(3);
} finally {
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C1 {

}
FuzzerInjectionPoint(7);
function f2(a3, a4) {
FuzzerInjectionPoint(8);
    const v5 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(9);
    const v6 = {};
FuzzerInjectionPoint(10);
    function f7(a8) {
FuzzerInjectionPoint(11);
        f2();
FuzzerInjectionPoint(12);
        const v10 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(13);
        const v11 = [-16787,-1098236850];
FuzzerInjectionPoint(14);
        const v12 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(15);
        function F13(a15, a16) {
FuzzerInjectionPoint(16);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        const v17 = F13(v10);
FuzzerInjectionPoint(19);
        const v20 = %WasmArray();
FuzzerInjectionPoint(20);
        [v17,v11,1e-15,-207.33561035990272,v12];
FuzzerInjectionPoint(21);
        const v22 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(27);
        function f23() {
FuzzerInjectionPoint(28);
            return v11;
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        class C24 extends f23 {

        }
FuzzerInjectionPoint(32);
        function f25(a26, a27, a28) {
FuzzerInjectionPoint(33);
            return a26;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        const v29 = f25(f7, v20, a3);
FuzzerInjectionPoint(36);
        f25(v29, v29);
FuzzerInjectionPoint(37);
        return f25;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    v6.get = f7;
FuzzerInjectionPoint(40);
    const v32 = new Proxy(v5, v6);
FuzzerInjectionPoint(41);
    v32[4] = v32;
FuzzerInjectionPoint(42);
    v32[3];
FuzzerInjectionPoint(43);
    return f2;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
C1.valueOf = f2;
FuzzerInjectionPoint(46);
try { C1.valueOf(C1, f2, C1, C1, C1); } catch (e) {}