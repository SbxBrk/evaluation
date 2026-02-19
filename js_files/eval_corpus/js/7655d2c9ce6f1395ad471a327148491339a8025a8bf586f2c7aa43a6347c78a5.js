
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v4;
FuzzerInjectionPoint(3);
    try { v4 = ("stringify").anchor("stringify"); } catch (e) {}
FuzzerInjectionPoint(4);
    v4.f = v4;
FuzzerInjectionPoint(5);
    const v12 = {

        e: "4294967295",

        p(a6, a7) {
FuzzerInjectionPoint(8);
            gc();
FuzzerInjectionPoint(9);
            a6["charCodeAt"]("g");
FuzzerInjectionPoint(10);
            return a7;
FuzzerInjectionPoint(11);
        },

        __proto__: "4294967295",

        c: v4,

        d: "stringify",

    };
FuzzerInjectionPoint(16);
    v12.c = v12;
FuzzerInjectionPoint(17);
    return v4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v13 = f0();
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
const v15 = f0();
FuzzerInjectionPoint(22);
try { v15.slice(f0, v13); } catch (e) {}
FuzzerInjectionPoint(23);
let v17;
FuzzerInjectionPoint(24);
try { v17 = v15.localeCompare(v15); } catch (e) {}
FuzzerInjectionPoint(25);
v17 * v17;
FuzzerInjectionPoint(26);
1613442428 / 1613442428;
FuzzerInjectionPoint(27);
const v22 = -4096 / -4096;
FuzzerInjectionPoint(28);
v22 - v22;
FuzzerInjectionPoint(29);
const v25 = -4096 % -4096;
FuzzerInjectionPoint(30);
v25 % v25;
FuzzerInjectionPoint(31);
class C27 {

    [1613442428];

    get a() {
FuzzerInjectionPoint(34);
    }

}
FuzzerInjectionPoint(36);
let v29;
FuzzerInjectionPoint(37);
try { v29 = new C27(); } catch (e) {}
FuzzerInjectionPoint(38);
const v31 = new Date();
FuzzerInjectionPoint(39);
const v32 = v31.setUTCSeconds();
FuzzerInjectionPoint(40);
const v34 = ("bigint").trimEnd;
FuzzerInjectionPoint(41);
const v35 = v34.name;
FuzzerInjectionPoint(42);
let v36;
FuzzerInjectionPoint(43);
try { v36 = v35.repeat(C27); } catch (e) {}
FuzzerInjectionPoint(44);
let v37;
FuzzerInjectionPoint(45);
try { v37 = v36.padStart(v34); } catch (e) {}
FuzzerInjectionPoint(46);
try { v37.charCodeAt(-4096); } catch (e) {}
FuzzerInjectionPoint(47);
let v41;
FuzzerInjectionPoint(48);
try { v41 = Int32Array.bind(v36); } catch (e) {}
FuzzerInjectionPoint(49);
try { v41.bind(v32); } catch (e) {}
FuzzerInjectionPoint(50);
const v43 = new Int32Array(127);
FuzzerInjectionPoint(51);
Uint32Array.g = Uint32Array;
FuzzerInjectionPoint(52);
const v46 = Uint32Array?.g;
FuzzerInjectionPoint(53);
try { new v46(-4096, v22, v29); } catch (e) {}
FuzzerInjectionPoint(54);
new Uint32Array(v43);