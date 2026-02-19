
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [129468.05504092737,103.80525921145681,415898.11454780283,-1000000000000.0,0.2359349762438111,-9.349821815790519e+307,229.55805650529214,2.2250738585072014e-308,-952.7093004346387,0.18285786483543398];
FuzzerInjectionPoint(2);
const v1 = [2.0,0.5885092649792376,1.953100485019263,1e-15,46440.084549112245,-1000.0];
FuzzerInjectionPoint(3);
[0.0,924.429360017026,-2.2250738585072014e-308,414.71393766037];
FuzzerInjectionPoint(4);
const v3 = /()a(?=b)c[Ifs\x60]/udi;
FuzzerInjectionPoint(5);
const v4 = /[^i\p{Script_Extensions=Greek}a{}hfr?]/mg;
FuzzerInjectionPoint(6);
const v5 = /x/vsgy;
FuzzerInjectionPoint(7);
let v6 = new WebAssembly.Memory({ initial: 6, address: 'i32' });
FuzzerInjectionPoint(8);
try { v6.constructor(v6); } catch (e) {}
FuzzerInjectionPoint(9);
[6.773260585847232e+307,-2.450083510004788,-1.0];
FuzzerInjectionPoint(10);
function f10(a11) {
FuzzerInjectionPoint(11);
    const v12 = { h: a11 };
FuzzerInjectionPoint(12);
    return a11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C14 {

    [v0];

    constructor(a16, a17, a18) {
FuzzerInjectionPoint(17);
        a16[13] = v5;
FuzzerInjectionPoint(18);
        super.e = v3;
FuzzerInjectionPoint(19);
        try { a17.map(a18, a16); } catch (e) {}
FuzzerInjectionPoint(20);
    }

    static f = v1;

    toString(a21, a22, a23, a24) {
FuzzerInjectionPoint(23);
        let v25 = 0;
FuzzerInjectionPoint(24);
        while ((() => {
FuzzerInjectionPoint(25);
                const v27 = v25 < 1;
FuzzerInjectionPoint(26);
                class C30 {

                    g;

                    h = "1073741823";

                    123;

                    c = -4.221877022850638;

                }
FuzzerInjectionPoint(32);
                return v27;
FuzzerInjectionPoint(33);
            })()) {
FuzzerInjectionPoint(34);
            let {"dotAll":v31,"sticky":v32,...v33} = v3;
FuzzerInjectionPoint(35);
            try { new a21(4294967297n); } catch (e) {}
FuzzerInjectionPoint(36);
            +v32;
FuzzerInjectionPoint(37);
            v25++;
FuzzerInjectionPoint(38);
        }
FuzzerInjectionPoint(39);
    }

}
FuzzerInjectionPoint(41);
const v37 = new C14(v4, v1, v4);
FuzzerInjectionPoint(42);
const v38 = new C14(v4, v37);
FuzzerInjectionPoint(43);
new C14(v4, v38, v3);
FuzzerInjectionPoint(44);
try {
FuzzerInjectionPoint(45);
const t0 = 0;
FuzzerInjectionPoint(46);
t0();
FuzzerInjectionPoint(47);
} catch (e) {}
FuzzerInjectionPoint(48);
function F44(a46) {
FuzzerInjectionPoint(49);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
class C47 extends F44 {

}
FuzzerInjectionPoint(53);
const v48 = new Float32Array();
FuzzerInjectionPoint(54);
const v50 = new Uint8ClampedArray(4096);
FuzzerInjectionPoint(55);
new Float32Array(F44, ...v50, 4096, C47, ...v48);