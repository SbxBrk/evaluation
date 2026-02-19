
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v7 = {

        __proto__: 536870887,

        ...-8.102091023170258e+307,

        16: 536870887,

        m(a5) {
FuzzerInjectionPoint(7);
            this + -8.102091023170258e+307;
FuzzerInjectionPoint(8);
            return a5;
FuzzerInjectionPoint(9);
        },

        1024: -1073741824,

    };
FuzzerInjectionPoint(12);
    return v7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v8 = f0();
FuzzerInjectionPoint(15);
const v9 = f0();
FuzzerInjectionPoint(16);
const v10 = f0();
FuzzerInjectionPoint(17);
const v11 = [v10,v10];
FuzzerInjectionPoint(18);
[v10];
FuzzerInjectionPoint(19);
[v8,f0,v11,f0];
FuzzerInjectionPoint(20);
[-53349,1902281377,-1,-1627340941,18497,52684];
FuzzerInjectionPoint(21);
[-2147483647,256,15,5701,-268435456];
FuzzerInjectionPoint(22);
[];
FuzzerInjectionPoint(23);
v9[1] = v9;
FuzzerInjectionPoint(24);
const v17 = `
FuzzerInjectionPoint(25);
`;
FuzzerInjectionPoint(26);
const v21 = {

    get unscopables() {
FuzzerInjectionPoint(28);
        try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(29);
        return v11;
FuzzerInjectionPoint(30);
    },

};
FuzzerInjectionPoint(32);
const v22 = { ...v21 };