
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v3 = {

        get e() {
FuzzerInjectionPoint(4);
            return super[this];
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    return f0;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v4 = f0();
FuzzerInjectionPoint(10);
const v5 = f0();
FuzzerInjectionPoint(11);
const v6 = f0();
FuzzerInjectionPoint(12);
try { v6.constructor(v4); } catch (e) {}
FuzzerInjectionPoint(13);
function F8(a10, a11) {
FuzzerInjectionPoint(14);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v12 = new F8(v5, v4);
FuzzerInjectionPoint(17);
const v13 = new F8(v5, v6);
FuzzerInjectionPoint(18);
const v14 = new F8(v4, f0);
FuzzerInjectionPoint(19);
const v15 = -Infinity;
FuzzerInjectionPoint(20);
[-1000000000.0];
FuzzerInjectionPoint(21);
const v19 = (v4 + v12)?.split;
FuzzerInjectionPoint(22);
try { v19(v14, v13); } catch (e) {}
FuzzerInjectionPoint(23);
try {
FuzzerInjectionPoint(24);
    v6.throw(f0, v4);
FuzzerInjectionPoint(25);
} catch(e22) {
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
[64536.31992664235];
FuzzerInjectionPoint(28);
[1000.0,-323.2227397198268,-5.0,-5.0];
FuzzerInjectionPoint(29);
const v25 = /Z()D{z}?/mdi;
FuzzerInjectionPoint(30);
new F8(-483.0953848898281, v15);
FuzzerInjectionPoint(31);
try { v25(); } catch (e) {}