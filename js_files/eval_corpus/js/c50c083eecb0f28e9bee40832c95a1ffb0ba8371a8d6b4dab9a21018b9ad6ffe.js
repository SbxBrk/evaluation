
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [52039,554392456];
FuzzerInjectionPoint(2);
v1[1];
FuzzerInjectionPoint(3);
const v4 = new Int8Array(v1);
FuzzerInjectionPoint(4);
new Uint32Array();
FuzzerInjectionPoint(5);
v4 && v4;
FuzzerInjectionPoint(6);
class C12 {

}
FuzzerInjectionPoint(8);
const v13 = C12.constructor;
FuzzerInjectionPoint(9);
try { new v13(); } catch (e) {}
FuzzerInjectionPoint(10);
const v16 = [];
FuzzerInjectionPoint(11);
const v20 = {

    __proto__: v16,

    valueOf() {
FuzzerInjectionPoint(14);
        this.reverse();
FuzzerInjectionPoint(15);
        const t0 = "dNd";
FuzzerInjectionPoint(16);
        t0[2699094064] -= v16;
FuzzerInjectionPoint(17);
    },

};
FuzzerInjectionPoint(19);
v20 ?? v20;
FuzzerInjectionPoint(20);
new BigInt64Array();
FuzzerInjectionPoint(21);
[-2.2250738585072014e-308,0.02230126222397122];
FuzzerInjectionPoint(22);
("p").localeCompare(4294967295);
FuzzerInjectionPoint(23);
1e-15 >> 1e-15;
FuzzerInjectionPoint(24);
127n / 127n;
FuzzerInjectionPoint(25);
function F36(a38, a39) {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
try { F36(Array, "-59952"); } catch (e) {}
FuzzerInjectionPoint(29);
const v41 = Array(43280);
FuzzerInjectionPoint(30);
try { v41.lastIndexOf(Float64Array); } catch (e) {}
FuzzerInjectionPoint(31);
class C43 {

}
FuzzerInjectionPoint(33);
638781084 << 638781084;
FuzzerInjectionPoint(34);
const v48 = [-7,129];
FuzzerInjectionPoint(35);
v48[1] = v48;
FuzzerInjectionPoint(36);
const v49 = ~v48;
FuzzerInjectionPoint(37);
v49 + v49;
FuzzerInjectionPoint(38);
new BigInt64Array(638781084);
FuzzerInjectionPoint(39);
function f52() {
FuzzerInjectionPoint(40);
}