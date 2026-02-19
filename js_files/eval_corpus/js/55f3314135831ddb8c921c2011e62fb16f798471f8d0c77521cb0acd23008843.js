
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    const v9 = {

        __proto__: f0,

        f: f0,

        o() {
FuzzerInjectionPoint(8);
            this[this];
FuzzerInjectionPoint(9);
            new Date();
FuzzerInjectionPoint(10);
            return -16;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
new Int32Array(4096);
FuzzerInjectionPoint(19);
new Uint32Array(161);
FuzzerInjectionPoint(20);
new Float64Array(1007);
FuzzerInjectionPoint(21);
function f22() {
FuzzerInjectionPoint(22);
    const v24 = new Float64Array();
FuzzerInjectionPoint(23);
    257 !== 257;
FuzzerInjectionPoint(24);
    new Uint32Array();
FuzzerInjectionPoint(25);
    const v32 = ([3.304732527738121,0.4877264063496559,1000000.0,4.823372383858803,606234.7872324677,-2.0,0.7859162287329075,NaN]).toSpliced();
FuzzerInjectionPoint(26);
    [-5.247871027381583,0.5122999688958234,0.0,0.263746856067291];
FuzzerInjectionPoint(27);
    const v34 = [1000000.0,-1000.0,7.704017034740125e+307,-0.0,-678398.9744410997,619617.7044031247];
FuzzerInjectionPoint(28);
    v34[3] = v34;
FuzzerInjectionPoint(29);
    const v35 = [-2147483649,341926594,5];
FuzzerInjectionPoint(30);
    try { v35.flat(); } catch (e) {}
FuzzerInjectionPoint(31);
    [-2,-35837,12198,-632419548,1481344592,1073741824,1000,8,-36503,-1];
FuzzerInjectionPoint(32);
    const v38 = [65537,5115,2147483647,64,-256,-9223372036854775807,-268435456,0];
FuzzerInjectionPoint(33);
    try { v38.forEach(); } catch (e) {}
FuzzerInjectionPoint(34);
    const v41 = 536870889n + 536870889n;
FuzzerInjectionPoint(35);
    [536870912,1979792005,-1024];
FuzzerInjectionPoint(36);
    [43680,-536870912,4294967297,9332,9223372036854775807,-9223372036854775808,-9,43727,1175231882];
FuzzerInjectionPoint(37);
    const v46 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(38);
    v46[5] = v46;
FuzzerInjectionPoint(39);
    class C47 {

        2981 = v32;

    }
FuzzerInjectionPoint(42);
    C47[2981] = C47;
FuzzerInjectionPoint(43);
    try { C47(); } catch (e) {}
FuzzerInjectionPoint(44);
    const v49 = %WasmArray();
FuzzerInjectionPoint(45);
    let v50 = 0;
FuzzerInjectionPoint(46);
    for (let i = 0; i < 25; i++) {
FuzzerInjectionPoint(47);
        v50 < 9;
FuzzerInjectionPoint(48);
        let v53;
FuzzerInjectionPoint(49);
        try { v53 = v46.toSpliced(); } catch (e) {}
FuzzerInjectionPoint(50);
        36 - 36;
FuzzerInjectionPoint(51);
        function F57(a59, a60, a61) {
FuzzerInjectionPoint(52);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(53);
            a60 ?? a60;
FuzzerInjectionPoint(54);
            const v63 = a61?.entries;
FuzzerInjectionPoint(55);
            try { new v63(Uint32Array, v41, 257, v63, v24); } catch (e) {}
FuzzerInjectionPoint(56);
            this.c = Array;
FuzzerInjectionPoint(57);
            this.c = v53;
FuzzerInjectionPoint(58);
            this.a = 1137335585n;
FuzzerInjectionPoint(59);
        }
FuzzerInjectionPoint(60);
        new F57(F57, 4294967295n, v53);
FuzzerInjectionPoint(61);
        new F57(C47, v53, v46);
FuzzerInjectionPoint(62);
        v50++;
FuzzerInjectionPoint(63);
    }
FuzzerInjectionPoint(64);
    function f68(a69) {
FuzzerInjectionPoint(65);
        const v70 = { a: f68 };
FuzzerInjectionPoint(66);
        return f68;
FuzzerInjectionPoint(67);
    }
FuzzerInjectionPoint(68);
    const v71 = [-5.0];
FuzzerInjectionPoint(69);
    const v72 = [-1000.0,-655552.0132400757];
FuzzerInjectionPoint(70);
    class C73 {

        [v72];

        p(a75, a76) {
FuzzerInjectionPoint(73);
            v71[4] ^= v72;
FuzzerInjectionPoint(74);
        }

    }
FuzzerInjectionPoint(76);
    return v72;
FuzzerInjectionPoint(77);
}
FuzzerInjectionPoint(78);
f22();
FuzzerInjectionPoint(79);
f22();
FuzzerInjectionPoint(80);
%OptimizeMaglevOnNextCall(f22);
FuzzerInjectionPoint(81);
f22();