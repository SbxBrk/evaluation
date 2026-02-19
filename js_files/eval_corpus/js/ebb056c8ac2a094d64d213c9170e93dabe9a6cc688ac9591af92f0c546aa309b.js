
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [256,255,3,2147483647,-1,352815772,65537,65535,-19666,-11558];
FuzzerInjectionPoint(5);
[-15699.353246924933,1e-15,1e-15,NaN,888.513071729672,-1.3305774890754652e+308,0.5746817362258281,NaN];
FuzzerInjectionPoint(6);
function f5() {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
class C6 extends f5 {

}
FuzzerInjectionPoint(10);
new C6();
FuzzerInjectionPoint(11);
~undefined;
FuzzerInjectionPoint(12);
Math.log2();
FuzzerInjectionPoint(13);
[536870912,1979792005,-1024];
FuzzerInjectionPoint(14);
[43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(15);
[-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(16);
class C20 {

}
FuzzerInjectionPoint(18);
const v21 = %WasmArray();
FuzzerInjectionPoint(19);
for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(20);
    function f22() {
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    [];
FuzzerInjectionPoint(23);
    function F25(a27, a28, a29) {
FuzzerInjectionPoint(24);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    function F31(a33, a34, a35) {
FuzzerInjectionPoint(27);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(28);
        a34 ?? a34;
FuzzerInjectionPoint(29);
        try { v21(); } catch (e) {}
FuzzerInjectionPoint(30);
        f5 = f22;
FuzzerInjectionPoint(31);
        function F38(a40, a41, a42, a43) {
FuzzerInjectionPoint(32);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
            this.b = F31;
FuzzerInjectionPoint(34);
        }
FuzzerInjectionPoint(35);
        const v44 = new F38();
FuzzerInjectionPoint(36);
        new F38(Int8Array, v2, v44, v44);
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    new F31();
FuzzerInjectionPoint(39);
    new F31();
FuzzerInjectionPoint(40);
}