
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = [4096,13,1024,129,1199911847,10,-11,9];
FuzzerInjectionPoint(5);
    const v5 = {};
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        const v8 = a7.copyWithin;
FuzzerInjectionPoint(8);
        let v9;
FuzzerInjectionPoint(9);
        try { v9 = new v8(); } catch (e) {}
FuzzerInjectionPoint(10);
        f1(v9, v5);
FuzzerInjectionPoint(11);
        const v11 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(12);
        const v12 = [-16787,-1098236850];
FuzzerInjectionPoint(13);
        const v13 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(14);
        function F14(a16, a17) {
FuzzerInjectionPoint(15);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        const v18 = F14(v11);
FuzzerInjectionPoint(18);
        const v21 = %WasmArray();
FuzzerInjectionPoint(19);
        const v22 = [v18,v12,1e-15,-207.33561035990272,v13];
FuzzerInjectionPoint(20);
        function f23() {
FuzzerInjectionPoint(21);
            return v22;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        class C24 extends f23 {

        }
FuzzerInjectionPoint(25);
        return v21;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    v5.get = f6;
FuzzerInjectionPoint(28);
    const v26 = new Proxy(v4, v5);
FuzzerInjectionPoint(29);
    v26[3];
FuzzerInjectionPoint(30);
    return a3;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
C0.valueOf = f1;
FuzzerInjectionPoint(33);
try { C0.valueOf(C0, f1, C0); } catch (e) {}