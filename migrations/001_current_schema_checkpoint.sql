--
-- PostgreSQL database dump
--

\restrict 7fXcqfnmdKT9X89CRlf192H04cagINsk74ux69GWtOgoOl6T4fTfaPnhYkZJSKK

-- Dumped from database version 16.14 (Ubuntu 16.14-0ubuntu0.24.04.1)
-- Dumped by pg_dump version 16.14 (Ubuntu 16.14-0ubuntu0.24.04.1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: achievement_progress; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.achievement_progress (
    guild_id bigint NOT NULL,
    discord_id bigint NOT NULL,
    achievement_code text NOT NULL,
    current_progress integer DEFAULT 0,
    updated_at timestamp with time zone DEFAULT now()
);


ALTER TABLE public.achievement_progress OWNER TO postgres;

--
-- Name: achievements; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.achievements (
    id integer NOT NULL,
    guild_id text NOT NULL,
    name text NOT NULL,
    description text,
    xp_reward integer DEFAULT 0 NOT NULL,
    lumens_reward integer DEFAULT 0 NOT NULL,
    hidden boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    achievement_code text NOT NULL,
    category text DEFAULT 'General'::text,
    rarity text DEFAULT 'Common'::text
);


ALTER TABLE public.achievements OWNER TO lantern_user;

--
-- Name: achievements_id_seq; Type: SEQUENCE; Schema: public; Owner: lantern_user
--

CREATE SEQUENCE public.achievements_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.achievements_id_seq OWNER TO lantern_user;

--
-- Name: achievements_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: lantern_user
--

ALTER SEQUENCE public.achievements_id_seq OWNED BY public.achievements.id;


--
-- Name: guild_settings; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.guild_settings (
    guild_id text NOT NULL,
    guild_name text,
    currency_name text DEFAULT 'Lumens'::text NOT NULL,
    quest_name text DEFAULT 'Quest'::text NOT NULL,
    reputation_name text DEFAULT 'Reputation'::text NOT NULL,
    new_member_title text DEFAULT 'Wanderer'::text NOT NULL,
    welcome_enabled boolean DEFAULT true NOT NULL,
    voice_xp_enabled boolean DEFAULT true NOT NULL,
    patreon_enabled boolean DEFAULT false NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.guild_settings OWNER TO lantern_user;

--
-- Name: level_titles; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.level_titles (
    guild_id text NOT NULL,
    level integer NOT NULL,
    title text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.level_titles OWNER TO lantern_user;

--
-- Name: reward_categories; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.reward_categories (
    id integer NOT NULL,
    guild_id text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    description text,
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.reward_categories OWNER TO lantern_user;

--
-- Name: reward_categories_id_seq; Type: SEQUENCE; Schema: public; Owner: lantern_user
--

CREATE SEQUENCE public.reward_categories_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reward_categories_id_seq OWNER TO lantern_user;

--
-- Name: reward_categories_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: lantern_user
--

ALTER SEQUENCE public.reward_categories_id_seq OWNED BY public.reward_categories.id;


--
-- Name: reward_items; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.reward_items (
    id integer NOT NULL,
    guild_id text NOT NULL,
    category_code text NOT NULL,
    code text NOT NULL,
    name text NOT NULL,
    description text,
    cost_lumens integer NOT NULL,
    requires_staff_approval boolean DEFAULT false NOT NULL,
    is_repeatable boolean DEFAULT true NOT NULL,
    cooldown_days integer,
    is_active boolean DEFAULT true NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.reward_items OWNER TO lantern_user;

--
-- Name: reward_items_id_seq; Type: SEQUENCE; Schema: public; Owner: lantern_user
--

CREATE SEQUENCE public.reward_items_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.reward_items_id_seq OWNER TO lantern_user;

--
-- Name: reward_items_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: lantern_user
--

ALTER SEQUENCE public.reward_items_id_seq OWNED BY public.reward_items.id;


--
-- Name: staff_permissions; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.staff_permissions (
    guild_id text NOT NULL,
    role_id text NOT NULL,
    permission_group text NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT staff_permissions_permission_group_check CHECK ((permission_group = ANY (ARRAY['founder'::text, 'steward'::text, 'moderator'::text, 'member'::text])))
);


ALTER TABLE public.staff_permissions OWNER TO lantern_user;

--
-- Name: user_achievements; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.user_achievements (
    id integer NOT NULL,
    guild_id text NOT NULL,
    discord_id text NOT NULL,
    achievement_code text NOT NULL,
    awarded_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.user_achievements OWNER TO lantern_user;

--
-- Name: user_achievements_id_seq; Type: SEQUENCE; Schema: public; Owner: lantern_user
--

CREATE SEQUENCE public.user_achievements_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.user_achievements_id_seq OWNER TO lantern_user;

--
-- Name: user_achievements_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: lantern_user
--

ALTER SEQUENCE public.user_achievements_id_seq OWNED BY public.user_achievements.id;


--
-- Name: user_quest_progress; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.user_quest_progress (
    id integer NOT NULL,
    guild_id text NOT NULL,
    discord_id text NOT NULL,
    quest_code text NOT NULL,
    current_progress integer DEFAULT 0 NOT NULL,
    completed boolean DEFAULT false NOT NULL,
    completed_at timestamp with time zone,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.user_quest_progress OWNER TO postgres;

--
-- Name: user_quest_progress_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.user_quest_progress_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.user_quest_progress_id_seq OWNER TO postgres;

--
-- Name: user_quest_progress_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.user_quest_progress_id_seq OWNED BY public.user_quest_progress.id;


--
-- Name: user_redemptions; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.user_redemptions (
    id integer NOT NULL,
    guild_id text NOT NULL,
    discord_id text NOT NULL,
    reward_code text NOT NULL,
    cost_lumens integer NOT NULL,
    status text DEFAULT 'pending'::text NOT NULL,
    notes text,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL,
    CONSTRAINT user_redemptions_status_check CHECK ((status = ANY (ARRAY['pending'::text, 'approved'::text, 'rejected'::text, 'fulfilled'::text, 'cancelled'::text])))
);


ALTER TABLE public.user_redemptions OWNER TO lantern_user;

--
-- Name: user_redemptions_id_seq; Type: SEQUENCE; Schema: public; Owner: lantern_user
--

CREATE SEQUENCE public.user_redemptions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.user_redemptions_id_seq OWNER TO lantern_user;

--
-- Name: user_redemptions_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: lantern_user
--

ALTER SEQUENCE public.user_redemptions_id_seq OWNED BY public.user_redemptions.id;


--
-- Name: users; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.users (
    guild_id text NOT NULL,
    discord_id text NOT NULL,
    username text,
    xp integer DEFAULT 0 NOT NULL,
    level integer DEFAULT 1 NOT NULL,
    lumens integer DEFAULT 0 NOT NULL,
    reputation integer DEFAULT 0 NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL,
    updated_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.users OWNER TO lantern_user;

--
-- Name: voice_sessions; Type: TABLE; Schema: public; Owner: lantern_user
--

CREATE TABLE public.voice_sessions (
    id integer NOT NULL,
    guild_id text NOT NULL,
    discord_id text NOT NULL,
    joined_at timestamp with time zone NOT NULL,
    left_at timestamp with time zone,
    duration_minutes integer DEFAULT 0,
    xp_awarded integer DEFAULT 0,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.voice_sessions OWNER TO lantern_user;

--
-- Name: voice_sessions_id_seq; Type: SEQUENCE; Schema: public; Owner: lantern_user
--

CREATE SEQUENCE public.voice_sessions_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.voice_sessions_id_seq OWNER TO lantern_user;

--
-- Name: voice_sessions_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: lantern_user
--

ALTER SEQUENCE public.voice_sessions_id_seq OWNED BY public.voice_sessions.id;


--
-- Name: achievements id; Type: DEFAULT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.achievements ALTER COLUMN id SET DEFAULT nextval('public.achievements_id_seq'::regclass);


--
-- Name: reward_categories id; Type: DEFAULT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.reward_categories ALTER COLUMN id SET DEFAULT nextval('public.reward_categories_id_seq'::regclass);


--
-- Name: reward_items id; Type: DEFAULT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.reward_items ALTER COLUMN id SET DEFAULT nextval('public.reward_items_id_seq'::regclass);


--
-- Name: user_achievements id; Type: DEFAULT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.user_achievements ALTER COLUMN id SET DEFAULT nextval('public.user_achievements_id_seq'::regclass);


--
-- Name: user_quest_progress id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_quest_progress ALTER COLUMN id SET DEFAULT nextval('public.user_quest_progress_id_seq'::regclass);


--
-- Name: user_redemptions id; Type: DEFAULT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.user_redemptions ALTER COLUMN id SET DEFAULT nextval('public.user_redemptions_id_seq'::regclass);


--
-- Name: voice_sessions id; Type: DEFAULT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.voice_sessions ALTER COLUMN id SET DEFAULT nextval('public.voice_sessions_id_seq'::regclass);


--
-- Name: achievement_progress achievement_progress_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.achievement_progress
    ADD CONSTRAINT achievement_progress_pkey PRIMARY KEY (guild_id, discord_id, achievement_code);


--
-- Name: achievements achievements_guild_id_achievement_code_unique; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.achievements
    ADD CONSTRAINT achievements_guild_id_achievement_code_unique UNIQUE (guild_id, achievement_code);


--
-- Name: achievements achievements_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.achievements
    ADD CONSTRAINT achievements_pkey PRIMARY KEY (id);


--
-- Name: guild_settings guild_settings_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.guild_settings
    ADD CONSTRAINT guild_settings_pkey PRIMARY KEY (guild_id);


--
-- Name: level_titles level_titles_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.level_titles
    ADD CONSTRAINT level_titles_pkey PRIMARY KEY (guild_id, level);


--
-- Name: reward_categories reward_categories_guild_id_code_key; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.reward_categories
    ADD CONSTRAINT reward_categories_guild_id_code_key UNIQUE (guild_id, code);


--
-- Name: reward_categories reward_categories_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.reward_categories
    ADD CONSTRAINT reward_categories_pkey PRIMARY KEY (id);


--
-- Name: reward_items reward_items_guild_id_code_key; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.reward_items
    ADD CONSTRAINT reward_items_guild_id_code_key UNIQUE (guild_id, code);


--
-- Name: reward_items reward_items_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.reward_items
    ADD CONSTRAINT reward_items_pkey PRIMARY KEY (id);


--
-- Name: staff_permissions staff_permissions_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.staff_permissions
    ADD CONSTRAINT staff_permissions_pkey PRIMARY KEY (guild_id, role_id);


--
-- Name: user_achievements user_achievements_guild_id_discord_id_achievement_code_key; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.user_achievements
    ADD CONSTRAINT user_achievements_guild_id_discord_id_achievement_code_key UNIQUE (guild_id, discord_id, achievement_code);


--
-- Name: user_achievements user_achievements_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.user_achievements
    ADD CONSTRAINT user_achievements_pkey PRIMARY KEY (id);


--
-- Name: user_quest_progress user_quest_progress_guild_id_discord_id_quest_code_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_quest_progress
    ADD CONSTRAINT user_quest_progress_guild_id_discord_id_quest_code_key UNIQUE (guild_id, discord_id, quest_code);


--
-- Name: user_quest_progress user_quest_progress_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.user_quest_progress
    ADD CONSTRAINT user_quest_progress_pkey PRIMARY KEY (id);


--
-- Name: user_redemptions user_redemptions_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.user_redemptions
    ADD CONSTRAINT user_redemptions_pkey PRIMARY KEY (id);


--
-- Name: users users_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.users
    ADD CONSTRAINT users_pkey PRIMARY KEY (guild_id, discord_id);


--
-- Name: voice_sessions voice_sessions_pkey; Type: CONSTRAINT; Schema: public; Owner: lantern_user
--

ALTER TABLE ONLY public.voice_sessions
    ADD CONSTRAINT voice_sessions_pkey PRIMARY KEY (id);


--
-- Name: TABLE achievement_progress; Type: ACL; Schema: public; Owner: postgres
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.achievement_progress TO lantern_user;


--
-- Name: TABLE user_quest_progress; Type: ACL; Schema: public; Owner: postgres
--

GRANT SELECT,INSERT,DELETE,UPDATE ON TABLE public.user_quest_progress TO lantern_user;


--
-- Name: SEQUENCE user_quest_progress_id_seq; Type: ACL; Schema: public; Owner: postgres
--

GRANT SELECT,USAGE ON SEQUENCE public.user_quest_progress_id_seq TO lantern_user;


--
-- Name: DEFAULT PRIVILEGES FOR SEQUENCES; Type: DEFAULT ACL; Schema: public; Owner: postgres
--

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT SELECT,USAGE ON SEQUENCES TO lantern_user;


--
-- Name: DEFAULT PRIVILEGES FOR TABLES; Type: DEFAULT ACL; Schema: public; Owner: postgres
--

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT SELECT,INSERT,DELETE,UPDATE ON TABLES TO lantern_user;


--
-- PostgreSQL database dump complete
--

\unrestrict 7fXcqfnmdKT9X89CRlf192H04cagINsk74ux69GWtOgoOl6T4fTfaPnhYkZJSKK

