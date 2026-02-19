
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {

    return f3;

}

class C7 {

    static ["arguments"] = f3;

    get e() {

    }

    static set h(a10) {

    }

}

const v30 = {

    toString(a12, a13, a14, a15) {

        let v16;

        try { v16 = this.toString(a13, a13, this, a12, a15); } catch (e) {}

        function f17(a18, a19, a20, a21) {

            const v23 = ({ ...this }).testRunner;

            try {

                C7.acos(Uint16Array, a21, "a", a15);

            } catch(e25) {

            }

            [a18,f17];

            const v27 = /[\p{Script_Extensions=Mongolian}&&\p{Number}]/dvgiy;

            v23.quit(v16, v27, a19, C7, v27);

            return a15;

        }

        f17(this, v16, a14, a12);

        return v16;

    },

};

v30.toString();